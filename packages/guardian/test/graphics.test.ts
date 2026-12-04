import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { maplibre } from '#core';
import { basemap, prepareForDatawrapper } from '#guardian/graphics';
import { light } from '#guardian/theme';

// The ids of the map style of Datawrapper. It also has `road_major_motorway_ramp-copy`, which the basemap does not need.
const datawrapperIds = [
	'background',
	'landuse_residential',
	'landcover_ice',
	'landcover_grass',
	'park',
	'landcover_wood',
	'mountains_1',
	'mountains_2',
	'mountains_3',
	'mountains_4',
	'mountains_5',
	'mountains_6',
	'waterway',
	'water-outline',
	'water',
	'ocean-outline',
	'ocean',
	'road_path-casing',
	'road_path',
	'tunnel_minor',
	'aeroway-area',
	'aeroway-taxiway',
	'aeroway-runway',
	'road_minor-casing',
	'road_secondary_tertiary-casing',
	'road_trunk-casing',
	'road_major_motorway_ramp-casing',
	'road_major_motorway-casing',
	'road_minor',
	'road_secondary_tertiary',
	'road_primary',
	'road_trunk',
	'road_major_motorway_ramp',
	'road_major_motorway',
	'tunnel_major',
	'tunnel_motorway',
	'railway-transit',
	'railway',
	'building',
	'waterway-bridge-case',
	'waterway-bridge',
	'bridge_minor case',
	'bridge_major_casing',
	'bridge_minor',
	'bridge_major',
	'boundary_state',
	'boundary_country',
	'water_name',
	'highway_name_other',
	'highway_name_motorway',
	'place_other',
	'place_suburb',
	'place_village',
	'place_town',
	'place_label_city',
	'place_capital',
	'place_city_large',
	'place_state',
	'place_country_other',
	'place_country_major',
	'building3d',
];

test('the Graphics basemap makes the map style of Datawrapper', () => {
	const style = prepareForDatawrapper(maplibre.style(basemap, light));
	expect(validateStyleMin(style)).toEqual([]);

	// The basemap adds service road and primary road casings, and splits out the disputed boundaries.
	const added = [
		'road_service_casing',
		'road_primary_casing',
		'boundary_disputed',
	];
	const ids = style.layers.map(({ id }) => id);
	expect(ids.filter((id) => !added.includes(id))).toEqual(datawrapperIds);

	expect(style.layers.some((layer) => 'metadata' in layer)).toBe(false);
});

test('a part of the Graphics basemap renders alone, but is not a Datawrapper style', () => {
	const style = maplibre.style(basemap.pick('land', 'labels.places'), light);
	expect(validateStyleMin(style)).toEqual([]);
	expect(Object.keys(style.sources)).toEqual(['openmaptiles']);
	expect(() => prepareForDatawrapper(style)).toThrow(
		'Layers not in the document',
	);
});
