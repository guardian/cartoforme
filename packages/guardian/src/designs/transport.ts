import { type Theme, design, zoom } from '#core';
import { lines, roads, tunnels, visibility } from '#guardian/tools';

const round = lines.joins('round');
const miter = lines.joins('miter');
const clear = 'rgba(0, 0, 0, 0)';

// The fill of the larger roads is stronger, from zoom 10 up to `until`.
const strongFill = ({ color }: Theme, until: number) =>
	zoom(
		{
			0: color('road.fill'),
			10: color('road.fill', { stronger: 0.25 }),
			[until]: color('road.fill'),
		},
		'step',
	);

const pathWidth = zoom({ 13: 0.3, 18: 3 }, 1.6);

export const roadPath = design(
	{ visibility, lines, roads },
	({ tools, theme }) => [
		{
			type: 'line',
			minzoom: 14,
			paint: { 'line-color': theme.color('road.fill', { fainter: 0.25 }) },
		},
		round,
		tools.roads.width(pathWidth),
		tools.visibility.opacity(zoom({ 15: 0.5, 16: 1 })),
	],
);

const minorWidth = zoom({ 13: 0.6, 18: 28 }, 1.8);

// A fill that draws no line. Its casing is among the casings of the surface roads, so that minor roads join at junctions.
export const roadMinor = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools }) => [
			{ type: 'line', minzoom: 5, paint: { 'line-color': clear } },
			round,
			tools.roads.width(minorWidth),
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
			tools.roads.width(minorWidth),
			tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
		],
	},
);

export const roadService = roadMinor.pick('casing');

const secondaryTertiaryWidth = zoom({ 10: 0.8, 13: 0.8, 18: 28 }, 1.6);

export const roadSecondaryTertiary = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.roads.width(secondaryTertiaryWidth),
		],
		fill: ({ tools, theme }) => [
			{ type: 'line', paint: { 'line-color': theme.color('road.fill') } },
			round,
			tools.roads.width(secondaryTertiaryWidth),
			tools.visibility.opacity(zoom({ 10: 0.5, 12: 1 })),
			{ minzoom: 10 },
		],
	},
);

const primaryWidth = zoom({ 4: 0.12, 13: 1.4, 18: 28 }, 1.4);

export const roadPrimary = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.roads.width(primaryWidth),
		],
		fill: ({ tools, theme }) => [
			{ type: 'line', paint: { 'line-color': theme.color('road.fill') } },
			round,
			tools.roads.width(primaryWidth),
			tools.visibility.opacity(zoom({ 8: 0.25, 11: 1 })),
			{ minzoom: 8 },
		],
	},
);

const trunkWidth = zoom({ 4: 0.2, 13: 3, 18: 30 }, 1.2);

export const roadTrunk = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.roads.width(trunkWidth),
		],
		fill: ({ tools, theme }) => [
			{ type: 'line', paint: { 'line-color': theme.color('road.fill') } },
			round,
			tools.roads.width(trunkWidth),
			tools.visibility.opacity(zoom({ 7: 0.25, 10: 1 })),
			{ minzoom: 7 },
		],
	},
);

const motorwayWidth = zoom({ 4: 0.3, 13: 4.8, 18: 30 }, 1.1);

export const roadMotorway = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.roads.width(motorwayWidth),
		],
		fill: ({ tools, theme }) => [
			{ type: 'line', paint: { 'line-color': strongFill(theme, 12) } },
			round,
			tools.roads.width(motorwayWidth),
			tools.visibility.opacity(zoom({ 5: 0.25, 10: 1 })),
			{ minzoom: 5 },
		],
	},
);

const rampWidth = zoom({ 12: 1, 13: 1.6, 18: 16 }, 1.1);

export const roadMotorwayRamp = design(
	{ lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': theme.color('road.casing') },
			},
			round,
			tools.roads.width(rampWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: { 'line-color': strongFill(theme, 13) },
			},
			round,
			tools.roads.width(rampWidth),
		],
	},
);

// The tunnel is a fill and, on each side, a dashed casing. The casing is drawn after the fill.
const tunnelMinorWidth = zoom({ 13: 0.6, 18: 28 }, 1.8);

export const tunnelMinor = design(
	{ visibility, lines, tunnels },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: { 'line-color': theme.color('road.fill', { fainter: 0.5 }) },
			},
			miter,
			tools.tunnels.width(tunnelMinorWidth),
			tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
			{ minzoom: 12 },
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
			tools.tunnels.width(tunnelMinorWidth),
			tools.visibility.opacity(zoom({ 12: 0.5, 13: 1 })),
			{ minzoom: 12 },
		],
	},
);

const tunnelMajorWidth = zoom({ 4: 0.12, 13: 1.4, 18: 28 }, 1.4);

export const tunnelMajor = design(
	{ visibility, lines, tunnels },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: { 'line-color': theme.color('road.fill', { fainter: 0.5 }) },
			},
			miter,
			tools.tunnels.width(tunnelMajorWidth),
			tools.visibility.opacity(zoom({ 8: 0.25, 10: 1 })),
			{ minzoom: 8 },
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
			tools.tunnels.width(tunnelMajorWidth),
			tools.visibility.opacity(zoom({ 8: 0.25, 10: 1 })),
			{ minzoom: 8 },
		],
	},
);

const tunnelMotorwayWidth = zoom({ 4: 0.3, 13: 4.8, 18: 30 }, 1.1);

export const tunnelMotorway = design(
	{ visibility, lines, tunnels },
	{
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: { 'line-color': theme.color('road.fill', { fainter: 0.5 }) },
			},
			miter,
			tools.tunnels.width(tunnelMotorwayWidth),
			tools.visibility.opacity(zoom({ 5: 0.25, 10: 1 })),
			{ minzoom: 5 },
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
			tools.tunnels.width(tunnelMotorwayWidth),
			tools.visibility.opacity(zoom({ 5: 0.25, 10: 1 })),
			{ minzoom: 5 },
		],
	},
);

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

export const aerowayArea = design({ visibility }, ({ tools, theme }) => [
	{
		type: 'fill',
		paint: {
			'fill-color': zoom(
				{
					0: theme.color('aeroway.fill', { stronger: 0.5 }),
					11: theme.color('aeroway.fill'),
				},
				'step',
			),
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
