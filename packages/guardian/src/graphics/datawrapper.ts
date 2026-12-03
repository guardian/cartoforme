import type {
	ExpressionFilterSpecification,
	LayerSpecification,
	StyleSpecification,
} from '@maplibre/maplibre-gl-style-spec';

// The id of each layer of the basemap in the map style of Datawrapper.
const ids: Readonly<Record<string, string>> = {
	background: 'background',

	'land-residential': 'landuse_residential',
	'land-ice': 'landcover_ice',
	'land-grass': 'landcover_grass',
	'land-wood': 'landcover_wood',

	'terrain-mountain-3': 'mountains_3',
	'terrain-mountain-4': 'mountains_4',
	'terrain-mountain-5': 'mountains_5',
	'terrain-mountain-6': 'mountains_6',

	'water-waterway': 'waterway',
	'water-body-outline': 'water-outline',
	'water-body-fill': 'water',
	'water-ocean-outline': 'ocean-outline',
	'water-ocean-fill': 'ocean',

	'road-path': 'road_path',
	'tunnel-minor-casing': 'tunnel_minor',

	'aeroway-area': 'aeroway-area',
	'aeroway-taxiway': 'aeroway-taxiway',
	'aeroway-runway': 'aeroway-runway',

	'road-service-casing': 'road_service_casing',
	'road-minor-casing': 'road_minor-casing',
	'road-secondary-tertiary-casing': 'road_secondary_tertiary-casing',
	'road-primary-casing': 'road_primary_casing',
	'road-trunk-casing': 'road_trunk-casing',
	'road-motorway-ramp-casing': 'road_major_motorway_ramp-casing',
	'road-motorway-casing': 'road_major_motorway-casing',
	'road-minor-fill': 'road_minor',
	'road-secondary-tertiary-fill': 'road_secondary_tertiary',
	'road-primary-fill': 'road_primary',
	'road-trunk-fill': 'road_trunk',
	'road-motorway-ramp-fill': 'road_major_motorway_ramp',
	'road-motorway-fill': 'road_major_motorway',

	'tunnel-major-casing': 'tunnel_major',
	'tunnel-motorway-casing': 'tunnel_motorway',

	// Datawrapper has two railway layers that are the same. The dash takes the id of the second.
	'rail-dash': 'railway-transit',
	'rail-line': 'railway',

	building: 'building',

	'bridge-waterway-casing': 'waterway-bridge-case',
	'bridge-waterway-fill': 'waterway-bridge',

	'boundary-state': 'boundary_state',
	'boundary-country': 'boundary_country',
	'boundary-disputed': 'boundary_disputed',

	'label-water-point': 'water_name',

	'label-road-other': 'highway_name_other',
	'label-road-motorway': 'highway_name_motorway',

	'label-place-other': 'place_other',
	'label-place-suburb': 'place_suburb',
	'label-place-village': 'place_village',
	'label-place-town': 'place_town',
	'label-place-city-minor': 'place_label_city',
	'label-place-capital': 'place_capital',
	'label-place-city-major': 'place_city_large',
	'label-place-state': 'place_state',
	'label-place-country-minor': 'place_country_other',
	'label-place-country-major': 'place_country_major',

	'building-3d': 'building3d',
};

const hidden = (
	id: string,
	type: 'fill' | 'line',
	sourceLayer: string,
	filter?: ExpressionFilterSpecification,
	source = 'openmaptiles',
): LayerSpecification => ({
	id,
	type,
	source,
	'source-layer': sourceLayer,
	...(filter === undefined ? {} : { filter }),
	layout: { visibility: 'none' },
});

const bridge = (classes: readonly string[]): ExpressionFilterSpecification => [
	'all',
	['==', ['geometry-type'], 'LineString'],
	['==', ['get', 'brunnel'], 'bridge'],
	['in', ['get', 'class'], ['literal', classes]],
];

const minorBridge = bridge(['minor_road', 'minor', 'minor_construction']);
const majorBridge = bridge([
	'primary',
	'primary_construction',
	'secondary',
	'secondary_construction',
	'tertiary',
	'tertiary_construction',
	'trunk',
]);

// Datawrapper needs these layers, but the basemap does not draw them.
const before: Readonly<Record<string, LayerSpecification[]>> = {
	'road-path': [
		hidden('road_path-casing', 'line', 'transportation', [
			'all',
			['==', ['geometry-type'], 'LineString'],
			[
				'in',
				['get', 'class'],
				[
					'literal',
					['path', 'path_construction', 'track', 'track_construction'],
				],
			],
		]),
	],
};

const after: Readonly<Record<string, LayerSpecification[]>> = {
	'land-grass': [hidden('park', 'fill', 'park')],
	'land-wood': [
		hidden('mountains_1', 'fill', 'relief', undefined, 'terrain'),
		hidden('mountains_2', 'fill', 'relief', undefined, 'terrain'),
	],
	'bridge-waterway-fill': [
		hidden('bridge_minor case', 'line', 'transportation', minorBridge),
		hidden('bridge_major_casing', 'line', 'transportation', majorBridge),
		hidden('bridge_minor', 'line', 'transportation', minorBridge),
		hidden('bridge_major', 'line', 'transportation', majorBridge),
	],
};

// The layers were made from the map style of Datawrapper, so its copyright stays.
const copyright =
	'Copyright (c) 2016, KlokanTech.com & OpenMapTiles contributors. ' +
	'Copyright (c) 2015, CartoDB Inc. All rights reserved. ' +
	"Derived from 'CartoDB Basemaps' (https://github.com/CartoDB/CartoDB-basemaps) " +
	'designed by Stamen and Paul Norman for CartoDB Inc., licensed under CC-BY 3.0.';

/**
 * Changes a style document of the whole Graphics basemap to the structure that the map tool of
 * Datawrapper needs. It changes the ids, adds the layers that Datawrapper needs but the basemap
 * does not draw, and removes the cartoforme metadata. Each layer of the basemap must be in the
 * document, and the document must have no other layers.
 */
export function prepareForDatawrapper(
	style: StyleSpecification,
): StyleSpecification {
	const unused = new Set(Object.keys(ids));
	const unknown: string[] = [];

	const layers = style.layers.flatMap((layer) => {
		const id = ids[layer.id];

		if (id === undefined) {
			unknown.push(layer.id);
			return [];
		}

		unused.delete(layer.id);

		return [
			...(before[layer.id] ?? []),
			withoutMarks({ ...layer, id }),
			...(after[layer.id] ?? []),
		];
	});

	if (unknown.length > 0 || unused.size > 0) {
		throw new Error(
			[
				'The layers of the document are not the layers of the Graphics basemap.',
				unknown.length > 0 &&
					`Layers with no Datawrapper id: ${unknown.join(', ')}`,
				unused.size > 0 &&
					`Layers not in the document: ${[...unused].join(', ')}`,
			]
				.filter(Boolean)
				.join('\n'),
		);
	}

	return {
		...style,
		name: 'Graphics',
		metadata: { ...metadataOf(style), copyright },
		layers,
	};
}

const metadataOf = (item: { metadata?: unknown }): Record<string, unknown> =>
	typeof item.metadata === 'object' && item.metadata !== null
		? { ...item.metadata }
		: {};

function withoutMarks(layer: LayerSpecification): LayerSpecification {
	const metadata = Object.fromEntries(
		Object.entries(metadataOf(layer)).filter(
			([key]) => !key.startsWith('cartoform:'),
		),
	);

	const { metadata: _, ...rest } = layer;

	return Object.keys(metadata).length === 0 ? rest : { ...rest, metadata };
}
