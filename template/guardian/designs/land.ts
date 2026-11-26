import { zoom, type ColorKey } from '../../../src/core';
import { design, layer } from '../theme';
import type { Guardian } from '../theme';
import { fills, visibility } from '../tools';

const clear = 'rgba(0, 0, 0, 0)';

export const background = layer(({ color }) => ({
	id: 'background',
	type: 'background',
	paint: { 'background-color': color('land.fill') },
}));

export const landResidential = design(
	{ visibility, fills },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'fill',
			paint: { 'fill-color': color('landuse.residential.fill') },
		},
		visibility.opacity(zoom({ 5: 0.25, 6: 1, 9: 1, 11: 0 })),
		{ minzoom: 5 },
	],
);

export const landIce = design(
	{ visibility, fills },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'fill',
			paint: { 'fill-color': color('ice.fill'), 'fill-outline-color': clear },
		},
		visibility.opacity(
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
	],
);

// Vegetation fades in as the map zooms in.
const vegetation = (role: ColorKey<Guardian>) =>
	design(
		{ visibility, fills },
		({ tools: { visibility }, theme: { color } }) => [
			{ type: 'fill', paint: { 'fill-color': color(role) } },
			visibility.opacity(zoom({ 5: 0.2, 14: 1 }, 1.2)),
			{ minzoom: 5 },
		],
	);

export const landGrass = vegetation('grass.fill');
export const landWood = vegetation('wood.fill');
export const landPark = vegetation('park.fill');

export const landPedestrian = design({ fills }, ({ theme: { color } }) => ({
	type: 'fill',
	paint: {
		'fill-color': color('pedestrian.fill'),
		'fill-outline-color': color('pedestrian.stroke'),
	},
}));

// The mountains are in six levels of data. The two looks are the white cap and the shade.
export const terrainCap = design(
	{ visibility, fills },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'fill',
			maxzoom: 12,
			paint: {
				'fill-color': color('mountain.cap.fill'),
				'fill-outline-color': clear,
			},
		},
		visibility.opacity(
			zoom({ 3: 0.0041, 3.5: 0.25, 6: 0.25, 11.9: 0.0041 }, 0.3),
		),
	],
);

export const terrainShade = design(
	{ visibility, fills },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'fill',
			maxzoom: 12,
			paint: {
				'fill-color': color('mountain.shade.fill'),
				'fill-outline-color': clear,
			},
		},
		visibility.opacity(
			zoom({ 3: 0.0041, 3.5: 0.25, 6: 0.18, 11.5: 0.15, 11.9: 0.03 }, 0.3),
		),
	],
);

export const building = design({ fills }, ({ theme: { color } }) => ({
	type: 'fill',
	minzoom: 14,
	paint: {
		'fill-color': color('building.fill'),
		'fill-outline-color': color('building.stroke'),
		'fill-antialias': true,
	},
}));

export const building3D = design(
	{ fills, visibility },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'fill-extrusion',
			minzoom: 14,
			paint: { 'fill-extrusion-color': color('building.extruded.fill') },
		},
		visibility.opacity(0.7),
	],
);
