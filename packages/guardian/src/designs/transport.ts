import { type Modify, type Value, design, mapOutputs, zoom } from '#core';
import { emphasis, line, road, tunnel, visibility } from '#guardian/tools';

const round = line.joins('round');
const miter = line.joins('miter');
const clear = 'rgba(0, 0, 0, 0)';

// A highlighted road is wider by a fixed amount
const highlightPx = 1.5;

const addWidth = (width: unknown) =>
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	mapOutputs(width as Value<number>, (w) =>
		typeof w === 'number' ? w + highlightPx : ['+', highlightPx, w],
	);

const roadHighlight: Modify = ({ name, gl, theme }) => {
	const width = addWidth(gl.paint['line-width']);
	if (name === 'casing') {
		return { paint: { 'line-width': width } };
	}
	const color = theme.color('road.fill.highlight');
	return {
		minzoom: 0,
		paint: { 'line-width': width, 'line-color': color },
	};
};

const roadEmphasis = emphasis({ highlight: roadHighlight });

// The casing of a tunnel is a line on each side of the gap, so the gap gets the extra width.
const tunnelHighlight: Modify = ({ name, gl, theme }) => {
	if (name === 'casing') {
		const gap = addWidth(gl.paint['line-gap-width']);
		return { paint: { 'line-gap-width': gap } };
	}
	const width = addWidth(gl.paint['line-width']);
	const color = theme.color('road.fill.highlight', {
		mix: ['background', 0.5],
	});
	return {
		minzoom: 0,
		paint: { 'line-width': width, 'line-color': color },
	};
};

const tunnelEmphasis = emphasis({ highlight: tunnelHighlight });

const pathWidth = zoom({ 13: 0.3, 18: 4 }, 1.6);

export const roadPath = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	({ tools, theme }) => [
		{
			type: 'line',
			minzoom: 14,
			paint: {
				'line-color': zoom({
					14: theme.color('road.fill', { mix: ['background', 0.6] }),
					16: theme.color('road.fill', { mix: ['background', 0.25] }),
				}),
			},
		},
		round,
		tools.road.width(pathWidth),
	],
);

const minorWidth = zoom({ 13: 0.8, 18: 28 }, 1.8);

// A fill that draws no line. Its casing is among the casings of the surface roads, so that minor roads join at junctions.
export const roadMinor = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools }) => [
			{ type: 'line', minzoom: 5, paint: { 'line-color': clear } },
			round,
			tools.road.width(minorWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: {
					'line-color': zoom({
						12: theme.color('road.fill', { mix: ['background', 0.5] }),
						13: theme.color('road.fill', { mix: ['background', 0.25] }),
						14: theme.color('road.fill'),
					}),
					'line-translate-anchor': 'map',
				},
			},
			round,
			tools.road.width(minorWidth),
		],
	},
);

export const roadService = roadMinor.pick('casing');

const secondaryTertiaryWidth = zoom({ 10: 0.8, 13: 1.0, 18: 28 }, 1.6);

export const roadSecondaryTertiary = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 13,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.road.width(secondaryTertiaryWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						10: theme.color('road.fill', { mix: ['background', 0.5] }),
						11: theme.color('road.fill', { mix: ['background', 0.25] }),
						12: theme.color('road.fill'),
					}),
				},
			},
			round,
			tools.road.width(secondaryTertiaryWidth),
			{ minzoom: 10 },
		],
	},
);

const primaryWidth = zoom({ 4: 0.12, 13: 1.8, 18: 28 }, 1.4);

export const roadPrimary = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: {
					'line-color': zoom({
						0: theme.color('road.casing', { mix: ['background', 0.75] }),
						13: theme.color('road.casing'),
					}),
				},
			},
			round,
			tools.road.width(primaryWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						8: theme.color('road.fill', { mix: ['background', 0.75] }),
						9: theme.color('road.fill', { mix: ['background', 0.5] }),
						10: theme.color('road.fill', { mix: ['background', 0.25] }),
						12: theme.color('road.fill'),
					}),
				},
			},
			round,
			tools.road.width(primaryWidth),
			{ minzoom: 8 },
		],
	},
);

const trunkWidth = zoom({ 4: 0.2, 13: 3.0, 18: 30 }, 1.2);

export const roadTrunk = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.road.width(trunkWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						7: theme.color('road.fill', { mix: ['background', 0.75] }),
						8: theme.color('road.fill', { mix: ['background', 0.5] }),
						9: theme.color('road.fill', { mix: ['background', 0.25] }),
						10: theme.color('road.fill'),
					}),
				},
			},
			round,
			tools.road.width(trunkWidth),
			{ minzoom: 7 },
		],
	},
);

const motorwayWidth = zoom({ 4: 0.3, 13: 4.8, 18: 30 }, 1.1);

export const roadMotorway = design(
	{ visibility, line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.road.width(motorwayWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						5: theme.color('road.fill', { mix: ['background', 0.75] }),
						6: theme.color('road.fill', { mix: ['background', 0.6] }),
						7: theme.color('road.fill', { mix: ['background', 0.45] }),
						8: theme.color('road.fill', { mix: ['background', 0.3] }),
						9: theme.color('road.fill', { mix: ['background', 0.15] }),
						10: theme.color('road.fill', { mix: ['background', -0.25] }),
						12: theme.color('road.fill'),
					}),
				},
			},
			round,
			tools.road.width(motorwayWidth),
			{ minzoom: 5 },
		],
	},
);

const rampWidth = zoom({ 12: 1, 13: 1.6, 18: 16 }, 1.1);

export const roadMotorwayRamp = design(
	{ line, road, emphasis: roadEmphasis },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.road.width(rampWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.fill') },
			},
			round,
			tools.road.width(rampWidth),
		],
	},
);

// The tunnel is a fill and, on each side, a dashed casing. The casing is drawn after the fill.
const tunnelMinorWidth = zoom({ 13: 0.6, 18: 28 }, 1.8);

export const tunnelMinor = design(
	{ visibility, line, tunnel, emphasis: tunnelEmphasis },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						12: theme.color('road.fill', { mix: ['background', 0.75] }),
						13: theme.color('road.fill', { mix: ['background', 0.5] }),
					}),
				},
			},
			miter,
			tools.tunnel.width(tunnelMinorWidth),
			{ minzoom: 12 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						12: theme.color('road.casing', { mix: ['background', 0.5] }),
						13: theme.color('road.casing'),
					}),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }),
				},
			},
			miter,
			tools.tunnel.width(tunnelMinorWidth),
			{ minzoom: 12 },
		],
	},
);

const tunnelMajorWidth = zoom({ 4: 0.12, 13: 1.4, 18: 28 }, 1.4);

export const tunnelMajor = design(
	{ visibility, line, tunnel, emphasis: tunnelEmphasis },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						8: theme.color('road.fill', { mix: ['background', 0.9] }),
						9: theme.color('road.fill', { mix: ['background', 0.7] }),
						10: theme.color('road.fill', { mix: ['background', 0.5] }),
					}),
				},
			},
			miter,
			tools.tunnel.width(tunnelMajorWidth),
			{ minzoom: 8 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						8: theme.color('road.casing', { mix: ['background', 0.75] }),
						9: theme.color('road.casing', { mix: ['background', 0.4] }),
						10: theme.color('road.casing'),
					}),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }),
				},
			},
			miter,
			tools.tunnel.width(tunnelMajorWidth),
			{ minzoom: 8 },
		],
	},
);

const tunnelMotorwayWidth = zoom({ 4: 0.3, 13: 4.8, 18: 30 }, 1.1);

export const tunnelMotorway = design(
	{ visibility, line, tunnel, emphasis: tunnelEmphasis },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						5: theme.color('road.fill', { mix: ['background', 0.9] }),
						6: theme.color('road.fill', { mix: ['background', 0.8] }),
						7: theme.color('road.fill', { mix: ['background', 0.7] }),
						8: theme.color('road.fill', { mix: ['background', 0.6] }),
						9: theme.color('road.fill', { mix: ['background', 0.55] }),
						10: theme.color('road.fill', { mix: ['background', 0.5] }),
					}),
				},
			},
			miter,
			tools.tunnel.width(tunnelMotorwayWidth),
			{ minzoom: 5 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						5: theme.color('road.casing', { mix: ['background', 0.75] }),
						6: theme.color('road.casing', { mix: ['background', 0.6] }),
						7: theme.color('road.casing', { mix: ['background', 0.45] }),
						8: theme.color('road.casing', { mix: ['background', 0.25] }),
						9: theme.color('road.casing', { mix: ['background', 0.15] }),
						10: theme.color('road.casing'),
					}),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }),
				},
			},
			miter,
			tools.tunnel.width(tunnelMotorwayWidth),
			{ minzoom: 5 },
		],
	},
);

// The railway is a dashed line on top of a thin line.
export const rail = design(
	{ visibility, line },
	{
		dash: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						13: theme.color('rail.line', { mix: ['background', 0.5] }),
						14: theme.color('rail.line'),
					}),
					'line-width': zoom({ 0: 3, 15: 4.5 }),
					'line-dasharray': [0.3, 4],
				},
			},
			tools.line.joins('miter'),
			{ minzoom: 13 },
		],
		line: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom({
						13: theme.color('rail.line', { mix: ['background', 0.5] }),
						14: theme.color('rail.line'),
					}),
					'line-width': zoom({ 0: 0.6, 15: 1 }),
				},
			},
			{ minzoom: 13 },
		],
	},
);

export const bridgeWaterway = design(
	{ line },
	{
		casing: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('bridge.casing', { opacity: 0.55 }),
					'line-width': zoom({ 4: 0.25, 20: 40 }, 1.55),
				},
			},
			miter,
		],
		fill: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('water.fill'),
					'line-width': zoom({ 4: 0.25, 20: 30 }, 1.55),
				},
			},
			round,
		],
	},
);

export const aerowayArea = design({ visibility }, ({ theme }) => [
	{
		type: 'fill',
		paint: {
			'fill-color': zoom({
				9: theme.color('aeroway.fill', { mix: ['background', 0.25] }),
				10: theme.color('aeroway.fill', { mix: ['background', -0.5] }),
				11: theme.color('aeroway.fill'),
			}),
			'fill-outline-color': zoom({
				9: theme.color('aeroway.stroke', { mix: ['background', 0.5] }),
				10: theme.color('aeroway.stroke'),
			}),
		},
	},
	{ minzoom: 9 },
]);

export const aerowayTaxiway = design({ visibility, line }, ({ theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': theme.color('road.fill', { mix: ['background', 0.25] }),
			'line-width': zoom({ 12: 1, 17: 10 }, 1.5),
		},
	},
	round,
	{ minzoom: 12 },
]);

export const aerowayRunway = design({ visibility, line }, ({ theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': theme.color('road.fill', { mix: ['background', 0.25] }),
			'line-width': zoom({ 11: 4, 17: 50 }, 1.5),
		},
	},
	miter,
	{ minzoom: 11 },
]);
