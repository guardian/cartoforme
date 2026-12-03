import { type LayerPart, type Theme, design, layer, zoom } from '#core';
import { fills, visibility } from '#guardian/tools';

const clear = 'rgba(0, 0, 0, 0)';

export const background = layer(({ color }) => ({
	id: 'background',
	type: 'background',
	paint: { 'background-color': color('background') },
}));

export const landResidential = design({ visibility, fills }, ({ theme }) => ({
	type: 'fill',
	minzoom: 5,
	maxzoom: 11,
	paint: {
		'fill-color': zoom(
			{
				5: theme.color('landuse.residential.fill', { fainter: 0.75 }),
				6: theme.color('landuse.residential.fill'),
				10: theme.color('landuse.residential.fill', { fainter: 0.25 }),
			},
			'step',
		),
	},
}));

export const landIce = design({ visibility, fills }, ({ theme }) => ({
	type: 'fill',
	paint: {
		'fill-color': zoom(
			{
				0: theme.color('ice.fill'),
				4: theme.color('ice.fill', { fainter: 0.5 }),
			},
			'step',
		),
		'fill-outline-color': clear,
	},
}));

// Vegetation gets stronger as the map zooms in.
const vegetation = (
	{ color }: Theme,
	role: 'grass.fill' | 'wood.fill' | 'park.fill',
): LayerPart<'fill'> => ({
	type: 'fill',
	minzoom: 5,
	paint: {
		'fill-color': zoom(
			{
				5: color(role, { fainter: 0.75 }),
				9: color(role, { fainter: 0.5 }),
				12: color(role, { fainter: 0.25 }),
				14: color(role),
			},
			'step',
		),
	},
});

export const landGrass = design({ visibility, fills }, ({ theme }) =>
	vegetation(theme, 'grass.fill'),
);

export const landWood = design({ visibility, fills }, ({ theme }) =>
	vegetation(theme, 'wood.fill'),
);

export const landPark = design({ visibility, fills }, ({ theme }) =>
	vegetation(theme, 'park.fill'),
);

export const landPedestrian = design({ fills }, ({ theme }) => ({
	type: 'fill',
	paint: {
		'fill-color': theme.color('pedestrian.fill'),
		'fill-outline-color': theme.color('pedestrian.stroke', { opacity: 0.5 }),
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

export const building3D = design({ fills, visibility }, ({ theme }) => ({
	type: 'fill-extrusion',
	minzoom: 14,
	paint: {
		'fill-extrusion-color': theme.color('building.extruded.fill', {
			fainter: 0.25,
		}),
	},
}));
