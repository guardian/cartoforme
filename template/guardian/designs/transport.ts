import { type Theme, type Value, design, zoom } from '../../../src/core';
import { lines, roads, tunnels, visibility } from '../tools';

const round = lines.joins('round');
const miter = lines.joins('miter');
const clear = 'rgba(0, 0, 0, 0)';

// Widths of the roads in px, by the size of the road.
const width = {
	path: zoom({ 13: 0.3, 18: 3 }, 1.6),
	minor: zoom({ 13: 0.6, 18: 28 }, 1.8),
	secondaryTertiary: zoom({ 10: 0.8, 13: 0.8, 18: 28 }, 1.6),
	primary: zoom({ 4: 0.12, 13: 1.4, 18: 28 }, 1.4),
	trunk: zoom({ 4: 0.2, 13: 3, 18: 30 }, 1.2),
	motorway: zoom({ 4: 0.3, 13: 4.8, 18: 30 }, 1.1),
	ramp: zoom({ 12: 1, 13: 1.6, 18: 16 }, 1.1),
};

// The casing of the major roads is darker from zoom 11.
const majorCasing = ({ color }: Theme) =>
	zoom({ 0: color('road.casing'), 11: color('road.major.casing') }, 'step');

// The fill of the larger roads is darker, from zoom 10 up to `until`.
const strongFill = ({ color }: Theme, until: number) =>
	zoom(
		{
			0: color('road.fill'),
			10: color('road.major.fill'),
			[until]: color('road.fill'),
		},
		'step',
	);

export const roadPath = design(
	{ visibility, lines, roads },
	({ tools, theme }) => [
		{
			type: 'line',
			minzoom: 14,
			paint: { 'line-color': theme.color('path.fill') },
		},
		round,
		tools.roads.width(width.path),
		tools.visibility.opacity(zoom({ 15: 0.5, 16: 1 })),
	],
);

// A fill that draws no line. Its casing is among the casings of the surface roads, so that minor roads join at junctions.
export const roadMinor = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools }) => [
			{ type: 'line', minzoom: 5, paint: { 'line-color': clear } },
			round,
			tools.roads.width(width.minor),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: {
					'line-color': theme.color('road.fill'),
					'line-translate-anchor': 'map',
				},
			},
			round,
			tools.roads.width(width.minor),
			tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
		],
	},
);

export const roadService = roadMinor.pick('casing');

// The roads of the major kinds share the casing. The kinds are different in width and in when they show.
const majorRoad = (
	size: Value<number>,
	fill: (theme: Theme) => Value<string>,
	fade: [number, number, number],
) => {
	const [from, to, min] = fade;
	return design(
		{ visibility, lines, roads },
		{
			casing: ({ tools, theme }) => [
				{
					type: 'line',
					minzoom: 12,
					paint: { 'line-color': majorCasing(theme) },
				},
				round,
				tools.roads.width(size),
			],
			fill: ({ tools, theme }) => [
				{ type: 'line', paint: { 'line-color': fill(theme) } },
				round,
				tools.roads.width(size),
				tools.visibility.opacity(zoom({ [from]: min, [to]: 1 })),
				{ minzoom: from },
			],
		},
	);
};

export const roadSecondaryTertiary = majorRoad(
	width.secondaryTertiary,
	({ color }) => color('road.fill'),
	[10, 12, 0.5],
);
export const roadPrimary = majorRoad(
	width.primary,
	({ color }) => color('road.fill'),
	[8, 11, 0.25],
);
export const roadTrunk = majorRoad(
	width.trunk,
	({ color }) => color('road.fill'),
	[7, 10, 0.25],
);
export const roadMotorway = majorRoad(
	width.motorway,
	(theme) => strongFill(theme, 12),
	[5, 10, 0.25],
);

export const roadMotorwayRamp = design(
	{ lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': majorCasing(theme) },
			},
			round,
			tools.roads.width(width.ramp),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': strongFill(theme, 13) },
			},
			round,
			tools.roads.width(width.ramp),
		],
	},
);

// The tunnel is a fill and, on each side, a dashed casing. The casing is drawn after the fill.
const tunnel = (
	size: Value<number>,
	fade: [from: number, to: number],
	min: { fill: number; casing: number },
) => {
	const [from, to] = fade;
	return design(
		{ visibility, lines, tunnels },
		{
			fill: ({ tools, theme }) => [
				{
					type: 'line',
					paint: { 'line-color': theme.color('road.tunnel.fill') },
				},
				miter,
				tools.tunnels.width(size),
				tools.visibility.opacity(zoom({ [from]: min.fill, [to]: 0.5 })),
				{ minzoom: from },
			],
			casing: ({ tools, theme }) => [
				{
					type: 'line',
					paint: {
						'line-color': theme.color('road.casing'),
						'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }, 'step'),
					},
				},
				miter,
				tools.tunnels.width(size),
				tools.visibility.opacity(zoom({ [from]: min.casing, [to]: 1 })),
				{ minzoom: from },
			],
		},
	);
};

export const tunnelMinor = tunnel(width.minor, [12, 13], {
	fill: 0.25,
	casing: 0.5,
});
export const tunnelMajor = tunnel(width.primary, [8, 10], {
	fill: 0.125,
	casing: 0.25,
});
export const tunnelMotorway = tunnel(width.motorway, [5, 10], {
	fill: 0.125,
	casing: 0.25,
});

// The railway is a dashed line on top of a thin line.
const railway = [visibility.opacity(zoom({ 13: 0.5, 14: 1 })), { minzoom: 13 }];

export const rail = design(
	{ visibility, lines },
	{
		dash: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('rail.line'),
					'line-width': zoom({ 0: 3, 15: 4.5 }, 'step'),
					'line-dasharray': [0.3, 4],
				},
			},
			tools.lines.joins('miter'),
			railway,
		],
		line: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('rail.line'),
					'line-width': zoom({ 0: 0.6, 15: 1 }, 'step'),
				},
			},
			railway,
		],
	},
);

export const bridgeWaterway = design(
	{ lines },
	{
		casing: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('bridge.casing'),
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

export const aerowayArea = design({ visibility }, ({ tools, theme }) => [
	{
		type: 'fill',
		paint: {
			'fill-color': theme.color('aeroway.fill'),
			'fill-outline-color': theme.color('aeroway.stroke'),
		},
	},
	tools.visibility.opacity(zoom({ 9: 0.5, 10: 1 })),
	{ minzoom: 9 },
]);

export const aerowayTaxiway = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('road.fill'),
				'line-width': zoom({ 12: 1, 17: 10 }, 1.5),
			},
		},
		round,
		tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
		{ minzoom: 12 },
	],
);

export const aerowayRunway = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('road.fill'),
				'line-width': zoom({ 11: 4, 17: 50 }, 1.5),
			},
		},
		miter,
		tools.visibility.opacity(zoom({ 11: 0.5, 12: 1 })),
		{ minzoom: 11 },
	],
);
