import { type ColorKey, design, layer, zoom } from '#core';
import { fills, visibility } from '#guardian/tools';

const clear = 'rgba(0, 0, 0, 0)';

export const background = layer(({ color }) => ({
	id: 'background',
	type: 'background',
	paint: { 'background-color': color('land.fill') },
}));

export const landResidential = design(
	{ visibility, fills },
	({ tools, theme }) => [
		{
			type: 'fill',
			paint: { 'fill-color': theme.color('landuse.residential.fill') },
		},
		tools.visibility.opacity(zoom({ 5: 0.25, 6: 1, 9: 1, 11: 0 })),
		{ minzoom: 5 },
	],
);

export const landIce = design({ visibility, fills }, ({ tools, theme }) => [
	{
		type: 'fill',
		paint: {
			'fill-color': theme.color('ice.fill'),
			'fill-outline-color': clear,
		},
	},
	tools.visibility.opacity(
		zoom({
			0: 0.9,
			3.99: 0.75,
			4: 0.65,
			6.99: 0.4325,
			7: 0.5625,
			7.99: 0.5,
			8: 0.375,
			8.99: 0.375,
			9: 0.5,
		}),
	),
]);

// Vegetation fades in as the map zooms in.
const vegetation = (role: ColorKey) =>
	design({ visibility, fills }, ({ tools, theme }) => [
		{ type: 'fill', paint: { 'fill-color': theme.color(role) } },
		tools.visibility.opacity(zoom({ 5: 0.18, 14: 1 }, 1.2)),
		{ minzoom: 5 },
	]);

export const landGrass = vegetation('grass.fill');
export const landWood = vegetation('wood.fill');
export const landPark = vegetation('park.fill');

export const landPedestrian = design({ fills }, ({ theme }) => ({
	type: 'fill',
	paint: {
		'fill-color': theme.color('pedestrian.fill'),
		'fill-outline-color': theme.color('pedestrian.stroke'),
	},
}));

// The shade levels of the relief are nested, so each level darkens the ones below it. The opacity
// of a level is high where it often stands alone, and low where several levels stack.
export const terrainShade = design(
	{ visibility, fills },
	({ tools, theme }) => [
		{
			type: 'fill',
			maxzoom: 12,
			paint: {
				'fill-color': theme.color('mountain.shade.fill'),
				'fill-outline-color': clear,
			},
		},
		tools.visibility.opacity(
			zoom(
				{
					3: 0.0041,
					3.5: 0.22,
					5: 0.18,
					7: 0.125,
					9: 0.09,
					11.5: 0.08,
					11.9: 0.025,
				},
				0.3,
			),
		),
	],
);

export const building = design({ fills }, ({ theme }) => ({
	type: 'fill',
	minzoom: 14,
	paint: {
		'fill-color': theme.color('building.fill'),
		'fill-outline-color': theme.color('building.stroke'),
		'fill-antialias': true,
	},
}));

export const building3D = design({ fills, visibility }, ({ tools, theme }) => [
	{
		type: 'fill-extrusion',
		minzoom: 14,
		paint: { 'fill-extrusion-color': theme.color('building.extruded.fill') },
	},
	tools.visibility.opacity(0.7),
]);
