import {
	validateStyleMin,
	type LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { design, group, layer, maplibre } from '#core';
import { basemap, protomaps } from '#guardian/interactives';
import { light } from '#guardian/theme';
import { fills } from '#guardian/tools';

const sources = {
	results: { type: 'geojson', data: 'https://example.com/results.json' },
} as const;

const ids = (layers: LayerSpecification[]) => layers.map(({ id }) => id);
const byId = (layers: LayerSpecification[], id: string) =>
	layers.find((l) => l.id === id);

test('a consumer changes stock pieces where they sit, and the stock stays the same', () => {
	const stock = JSON.stringify(basemap.render(light));

	const landMass = design({ fills }, ({ theme: { color } }) => ({
		type: 'fill',
		paint: { 'fill-color': color('background') },
	}))
		.id('land-mass')
		.source(protomaps.earth)
		.filter((f) => f.is('kind', 'earth'));

	const cities = ['Reading', 'Basingstoke'] as const;

	const map = basemap
		.pick('background', 'land', 'labels.places.cityMajor')
		.theme({
			options: { textField: ['coalesce', ['get', 'name:en'], ['get', 'name']] },
		})
		.insert({ after: 'background' }, { landMass })
		.edit('labels.places.cityMajor', (plate) =>
			plate
				.filter((f) => f.drop('capital', 'min_zoom').is('name', ...cities))
				.redesign(({ tools: { label } }) => [label.size(13), { minzoom: 0 }]),
		);

	const style = maplibre.style(map, light);
	expect(validateStyleMin(style)).toEqual([]);
	expect(ids(style.layers)).toEqual([
		'background',
		'land-mass',
		'land-residential',
		'land-ice',
		'land-grass',
		'land-grass-park',
		'land-wood',
		'label-place-city-major',
	]);
	expect(byId(style.layers, 'label-place-city-major')).toMatchObject({
		minzoom: 0,
		filter: [
			'all',
			['==', ['geometry-type'], 'Point'],
			['==', ['get', 'kind'], 'locality'],
			['==', ['get', 'kind_detail'], 'city'],
			['in', ['get', 'name'], ['literal', cities]],
		],
		layout: {
			'text-size': 13,
			'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
		},
	});
	expect(byId(style.layers, 'land-wood')).toEqual(
		byId(basemap.pick('land').render(light), 'land-wood'),
	);
	expect(JSON.stringify(basemap.render(light))).toBe(stock);
});

test('a consumer draws their data between the basemap and its labels', () => {
	const results = layer({
		id: 'results',
		type: 'fill',
		source: 'results',
		paint: { 'fill-color': ['get', 'colour'] },
	});

	const base = basemap
		.omit('labels')
		.edit('roads', (roads) =>
			roads.redesign(({ tools }) => tools.visibility?.dim(0.5)),
		);
	const labels = basemap
		.pick('labels.places')
		.edit('labels.places', (places) => places.theme({ sizes: { sm: 10 } }));
	const map = group({ base, results, labels });

	const style = maplibre.style(map, light, { sources });
	expect(validateStyleMin(style)).toEqual([]);

	const order = ids(style.layers);
	expect(order.indexOf('results')).toBe(base.render(light).length);
	expect(order.at(-1)).toBe('label-place-country-major');
	expect(byId(style.layers, 'road-path')).toMatchObject({
		paint: {
			'line-opacity': ['interpolate', ['linear'], ['zoom'], 15, 0.25, 16, 0.5],
		},
	});
	expect(byId(style.layers, 'label-place-state')).toMatchObject({
		layout: { 'text-size': ['step', ['zoom'], 10, 6, 13] },
	});

	expect(() => group({ a: basemap, b: basemap }).render(light)).toThrow(
		'More than one layer has the id "background".',
	);
});
