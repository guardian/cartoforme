import { design, layer, zoom } from '#core';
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
		tools.visibility.opacity(zoom({ 5: 0.25, 6: 1, 9: 1, 11: 0 }, 2)),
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
	tools.visibility.opacity(zoom({ 0: 0.9, 8: 0.4 })),
]);

// Vegetation fades in as the map zooms in.
export const landGrass = design({ visibility, fills }, ({ tools, theme }) => [
	{ type: 'fill', paint: { 'fill-color': theme.color('grass.fill') } },
	tools.visibility.opacity(zoom({ 5: 0.18, 14: 1 }, 1.2)),
	{ minzoom: 5 },
]);

export const landWood = design({ visibility, fills }, ({ tools, theme }) => [
	{ type: 'fill', paint: { 'fill-color': theme.color('wood.fill') } },
	tools.visibility.opacity(zoom({ 5: 0.18, 14: 1 }, 1.2)),
	{ minzoom: 5 },
]);

export const landPark = design({ visibility, fills }, ({ tools, theme }) => [
	{ type: 'fill', paint: { 'fill-color': theme.color('park.fill') } },
	tools.visibility.opacity(zoom({ 5: 0.18, 14: 1 }, 1.2)),
	{ minzoom: 5 },
]);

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
			maxzoom: 14,
			paint: {
				'fill-color': theme.color('mountain.shade.fill'),
				'fill-outline-color': clear,
			},
		},
		tools.visibility.opacity(
			zoom({
				4: 0.16,
				11: 0.08,
				14: 0,
			}),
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
