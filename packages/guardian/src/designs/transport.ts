import { design, zoom } from '#core';
import { lines, roads, tunnels, visibility } from '#guardian/tools';

const round = lines.joins('round');
const miter = lines.joins('miter');
const clear = 'rgba(0, 0, 0, 0)';

const pathWidth = zoom({ 13: 0.3, 18: 3 }, 1.6);

export const roadPath = design(
	{ visibility, lines, roads },
	({ tools, theme }) => [
		{
			type: 'line',
			minzoom: 14,
			paint: {
				'line-color': zoom(
					{
						14: theme.color('road.fill', { fainter: 0.6 }),
						16: theme.color('road.fill', { fainter: 0.25 }),
					},
					'step',
				),
			},
		},
		round,
		tools.roads.width(pathWidth),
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
					'line-color': zoom(
						{
							12: theme.color('road.fill', { fainter: 0.5 }),
							13: theme.color('road.fill', { fainter: 0.25 }),
							14: theme.color('road.fill'),
						},
						'step',
					),
					'line-translate-anchor': 'map',
				},
			},
			round,
			tools.roads.width(minorWidth),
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
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							10: theme.color('road.fill', { fainter: 0.5 }),
							11: theme.color('road.fill', { fainter: 0.25 }),
							12: theme.color('road.fill'),
						},
						'step',
					),
				},
			},
			round,
			tools.roads.width(secondaryTertiaryWidth),
			{ minzoom: 10 },
		],
	},
);

const primaryWidth = zoom({ 4: 0.12, 13: 2.0, 18: 28 }, 1.4);

export const roadPrimary = design(
	{ visibility, lines, roads },
	{
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				minzoom: 12,
				paint: {
					'line-color': zoom({
						0: theme.color('road.casing', { fainter: 0.75 }),
						13: theme.color('road.casing'),
					}),
				},
			},
			round,
			tools.roads.width(primaryWidth),
		],
		fill: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							8: theme.color('road.fill', { fainter: 0.75 }),
							9: theme.color('road.fill', { fainter: 0.5 }),
							10: theme.color('road.fill', { fainter: 0.25 }),
							12: theme.color('road.fill'),
						},
						'step',
					),
				},
			},
			round,
			tools.roads.width(primaryWidth),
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
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							7: theme.color('road.fill', { fainter: 0.75 }),
							8: theme.color('road.fill', { fainter: 0.5 }),
							9: theme.color('road.fill', { fainter: 0.25 }),
							10: theme.color('road.fill'),
						},
						'step',
					),
				},
			},
			round,
			tools.roads.width(trunkWidth),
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
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							5: theme.color('road.fill', { fainter: 0.75 }),
							6: theme.color('road.fill', { fainter: 0.6 }),
							7: theme.color('road.fill', { fainter: 0.45 }),
							8: theme.color('road.fill', { fainter: 0.3 }),
							9: theme.color('road.fill', { fainter: 0.15 }),
							10: theme.color('road.fill', { stronger: 0.25 }),
							12: theme.color('road.fill'),
						},
						'step',
					),
				},
			},
			round,
			tools.roads.width(motorwayWidth),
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
				paint: {
					'line-color': zoom(
						{
							0: theme.color('road.fill'),
							10: theme.color('road.fill', { stronger: 0.25 }),
							13: theme.color('road.fill'),
						},
						'step',
					),
				},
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
				paint: {
					'line-color': zoom(
						{
							12: theme.color('road.fill', { fainter: 0.75 }),
							13: theme.color('road.fill', { fainter: 0.5 }),
						},
						'step',
					),
				},
			},
			miter,
			tools.tunnels.width(tunnelMinorWidth),
			{ minzoom: 12 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							12: theme.color('road.casing', { fainter: 0.5 }),
							13: theme.color('road.casing'),
						},
						'step',
					),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }, 'step'),
				},
			},
			miter,
			tools.tunnels.width(tunnelMinorWidth),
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
				paint: {
					'line-color': zoom(
						{
							8: theme.color('road.fill', { fainter: 0.9 }),
							9: theme.color('road.fill', { fainter: 0.7 }),
							10: theme.color('road.fill', { fainter: 0.5 }),
						},
						'step',
					),
				},
			},
			miter,
			tools.tunnels.width(tunnelMajorWidth),
			{ minzoom: 8 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							8: theme.color('road.casing', { fainter: 0.75 }),
							9: theme.color('road.casing', { fainter: 0.4 }),
							10: theme.color('road.casing'),
						},
						'step',
					),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }, 'step'),
				},
			},
			miter,
			tools.tunnels.width(tunnelMajorWidth),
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
				paint: {
					'line-color': zoom(
						{
							5: theme.color('road.fill', { fainter: 0.9 }),
							6: theme.color('road.fill', { fainter: 0.8 }),
							7: theme.color('road.fill', { fainter: 0.7 }),
							8: theme.color('road.fill', { fainter: 0.6 }),
							9: theme.color('road.fill', { fainter: 0.55 }),
							10: theme.color('road.fill', { fainter: 0.5 }),
						},
						'step',
					),
				},
			},
			miter,
			tools.tunnels.width(tunnelMotorwayWidth),
			{ minzoom: 5 },
		],
		casing: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							5: theme.color('road.casing', { fainter: 0.75 }),
							6: theme.color('road.casing', { fainter: 0.6 }),
							7: theme.color('road.casing', { fainter: 0.45 }),
							8: theme.color('road.casing', { fainter: 0.25 }),
							9: theme.color('road.casing', { fainter: 0.15 }),
							10: theme.color('road.casing'),
						},
						'step',
					),
					'line-dasharray': zoom({ 0: [3, 2], 16: [5, 3] }, 'step'),
				},
			},
			miter,
			tools.tunnels.width(tunnelMotorwayWidth),
			{ minzoom: 5 },
		],
	},
);

// The railway is a dashed line on top of a thin line.
export const rail = design(
	{ visibility, lines },
	{
		dash: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							13: theme.color('rail.line', { fainter: 0.5 }),
							14: theme.color('rail.line'),
						},
						'step',
					),
					'line-width': zoom({ 0: 3, 15: 4.5 }, 'step'),
					'line-dasharray': [0.3, 4],
				},
			},
			tools.lines.joins('miter'),
			{ minzoom: 13 },
		],
		line: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': zoom(
						{
							13: theme.color('rail.line', { fainter: 0.5 }),
							14: theme.color('rail.line'),
						},
						'step',
					),
					'line-width': zoom({ 0: 0.6, 15: 1 }, 'step'),
				},
			},
			{ minzoom: 13 },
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

export const aerowayArea = design({ visibility }, ({ theme }) => [
	{
		type: 'fill',
		paint: {
			'fill-color': zoom(
				{
					9: theme.color('aeroway.fill', { fainter: 0.25 }),
					10: theme.color('aeroway.fill', { stronger: 0.5 }),
					11: theme.color('aeroway.fill'),
				},
				'step',
			),
			'fill-outline-color': zoom(
				{
					9: theme.color('aeroway.stroke', { fainter: 0.5 }),
					10: theme.color('aeroway.stroke'),
				},
				'step',
			),
		},
	},
	{ minzoom: 9 },
]);

export const aerowayTaxiway = design({ visibility, lines }, ({ theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': zoom(
				{
					12: theme.color('road.fill', { fainter: 0.5 }),
					13: theme.color('road.fill'),
				},
				'step',
			),
			'line-width': zoom({ 12: 1, 17: 10 }, 1.5),
		},
	},
	round,
	{ minzoom: 12 },
]);

export const aerowayRunway = design({ visibility, lines }, ({ theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': zoom(
				{
					11: theme.color('road.fill', { fainter: 0.5 }),
					12: theme.color('road.fill'),
				},
				'step',
			),
			'line-width': zoom({ 11: 4, 17: 50 }, 1.5),
		},
	},
	miter,
	{ minzoom: 11 },
]);
