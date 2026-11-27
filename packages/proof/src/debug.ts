import type { Map } from 'maplibre-gl';

// The debug layers draw every source layer of the vector sources. A tile has all its layers, so
// this adds no requests. The sources have no TileJSON, so the map cannot list their source
// layers. Proof uses the known layers of each schema. A layer that a tile does not have draws nothing.

const prefix = '__debug__';

const openmaptiles = [
	'water',
	'waterway',
	'landcover',
	'landuse',
	'mountain_peak',
	'park',
	'boundary',
	'aeroway',
	'transportation',
	'building',
	'water_name',
	'transportation_name',
	'place',
	'housenumber',
	'poi',
	'aerodrome_label',
];

// From https://docs.protomaps.com/basemaps/layers.
const protomaps = [
	'earth',
	'landuse',
	'natural',
	'landcover',
	'water',
	'physical_line',
	'physical_point',
	'roads',
	'transit',
	'boundaries',
	'buildings',
	'places',
	'pois',
];

// A source that is not here uses the OpenMapTiles schema.
const schemas: Readonly<Record<string, readonly string[]>> = {
	protomaps,
	openmaptiles,
	terrain: ['relief'],
};

const colors = {
	fill: 'rgba(255, 0, 128, 0.15)',
	fillOutline: 'rgba(255, 0, 128, 0.6)',
	line: 'rgba(0, 128, 255, 0.7)',
	circle: 'rgba(255, 128, 0, 0.8)',
};

// Boundaries and waterways must look different from roads.
const lineColors: Readonly<Record<string, string>> = {
	boundary: 'rgba(160, 32, 240, 0.8)',
	boundaries: 'rgba(160, 32, 240, 0.8)',
	waterway: 'rgba(0, 200, 200, 0.8)',
};

export const isDebugLayer = (id: string): boolean => id.startsWith(prefix);

/**
 * The geometry of a debug layer, such as `debug line`, or the id of another layer.
 */
export function layerLabel(id: string): string {
	if (!isDebugLayer(id)) {
		return id;
	}

	return `debug ${id.slice(id.lastIndexOf('__') + 2)}`;
}

function add(map: Map): void {
	const sources = Object.entries(map.getStyle().sources);

	for (const [source, definition] of sources) {
		if (definition.type !== 'vector') {
			continue;
		}

		for (const sourceLayer of schemas[source] ?? openmaptiles) {
			const base = `${prefix}${source}__${sourceLayer}`;
			const common = { source, 'source-layer': sourceLayer };

			map.addLayer({
				...common,
				id: `${base}__fill`,
				type: 'fill',
				filter: ['==', ['geometry-type'], 'Polygon'],
				paint: {
					'fill-color': colors.fill,
					'fill-outline-color': colors.fillOutline,
				},
			});
			map.addLayer({
				...common,
				id: `${base}__line`,
				type: 'line',
				filter: ['==', ['geometry-type'], 'LineString'],
				paint: {
					'line-color': lineColors[sourceLayer] ?? colors.line,
					'line-width': 1.5,
				},
			});
			map.addLayer({
				...common,
				id: `${base}__circle`,
				type: 'circle',
				filter: ['==', ['geometry-type'], 'Point'],
				paint: {
					'circle-color': colors.circle,
					'circle-radius': 3,
					'circle-stroke-color': '#fff',
					'circle-stroke-width': 0.5,
				},
			});
		}
	}
}

export function removeDebug(map: Map): void {
	for (const layer of map.getStyle().layers) {
		if (isDebugLayer(layer.id)) {
			map.removeLayer(layer.id);
		}
	}
}

/**
 * Adds the debug layers. If the style is not loaded, they are added when the map is idle.
 */
export function addDebug(map: Map): void {
	if (!map.isStyleLoaded()) {
		map.once('idle', () => addDebug(map));
		return;
	}

	removeDebug(map);
	add(map);
}
