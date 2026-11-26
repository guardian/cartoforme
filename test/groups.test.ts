import {
	validateStyleMin,
	type LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { describe, expect, test } from 'vitest';
import { design, group, layer } from '../src/core';
import { protomaps } from '../src/protomaps';
import { basemap } from '../template/guardian/protomaps';
import { light } from '../template/guardian/theme';
import { fills } from '../template/guardian/tools';

const validate = (layers: LayerSpecification[]) =>
	validateStyleMin({
		version: 8,
		glyphs: 'https://example.com/{fontstack}/{range}.pbf',
		sprite: 'https://example.com/sprite',
		sources: {
			protomaps: { type: 'vector', url: 'https://example.com/tiles.json' },
			results: { type: 'geojson', data: 'https://example.com/results.json' },
		},
		layers,
	});

const ids = (layers: LayerSpecification[]) => layers.map(({ id }) => id);
const byId = (layers: LayerSpecification[], id: string) =>
	layers.find((l) => l.id === id);

describe('the protomaps basemap', () => {
	test('renders valid GL', () => {
		expect(validate(basemap.render(light))).toEqual([]);
	});

	test('draws all surface road casings before the fills', () => {
		const surface = ids(basemap.pick('roads.surface').render(light));
		const fills = surface.filter((id) => id.endsWith('-fill'));
		expect(surface.slice(0, surface.length - fills.length)).toEqual([
			'road-service-casing',
			'road-minor-casing',
			'road-secondary-tertiary-casing',
			'road-primary-casing',
			'road-trunk-casing',
			'road-motorway-ramp-casing',
			'road-motorway-casing',
		]);
	});
});

test('a consumer changes stock pieces where they sit', () => {
	const landMass = design({ fills }, ({ theme: { color } }) => ({
		type: 'fill',
		paint: {
			'fill-color': color('land.fill'),
			'fill-outline-color': color('boundary.state.line'),
		},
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
		.edit('labels.places.cityMajor', (mark) =>
			mark
				.filter((f) => f.drop('capital', 'min_zoom').is('name', ...cities))
				.style(({ tools: { label } }) => [label.size(13), { minzoom: 0 }]),
		);

	const layers = map.render(light);
	expect(validate(layers)).toEqual([]);
	expect(ids(layers)).toEqual([
		'background',
		'land-mass',
		'land-residential',
		'land-ice',
		'land-grass',
		'land-grass-park',
		'land-wood',
		'label-place-city-major',
	]);
	expect(byId(layers, 'label-place-city-major')).toMatchObject({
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
});

test('a consumer draws data between the basemap and its labels', () => {
	const results = layer({
		id: 'results',
		type: 'fill',
		source: 'results',
		paint: { 'fill-color': ['get', 'colour'] },
	});

	const base = basemap
		.omit('labels')
		.edit('roads', (roads) =>
			roads.style(({ tools }) => tools.visibility?.dim(0.5)),
		);
	const labels = basemap
		.pick('labels.places')
		.edit('labels.places', (places) => places.theme({ sizes: { sm: 10 } }));
	const map = group({ base, results, labels });

	const layers = map.render(light);
	expect(validate(layers)).toEqual([]);
	const order = ids(layers);
	expect(order.indexOf('results')).toBe(ids(base.render(light)).length);
	expect(order.at(-1)).toBe('label-place-country-major');

	const plain = basemap.render(light);
	expect(byId(layers, 'road-path')).toMatchObject({
		paint: {
			'line-opacity': ['interpolate', ['linear'], ['zoom'], 15, 0.25, 16, 0.5],
		},
	});
	expect(byId(layers, 'water-body-fill')).toEqual(
		byId(plain, 'water-body-fill'),
	);
	expect(byId(layers, 'label-road-other')).toBeUndefined();
	expect(byId(layers, 'label-place-state')).toMatchObject({
		layout: { 'text-size': ['step', ['zoom'], 10, 6, 13] },
	});
});

test('ids must be unique', () => {
	expect(() => group({ a: basemap, b: basemap }).render(light)).toThrow(
		'More than one layer has the id "background".',
	);
});

test('the outermost group decides the theme', () => {
	const night = light.extend({ colors: { 'land.fill': '#101010' } });
	const layers = group({ map: basemap }).render(night);
	expect(byId(layers, 'background')).toMatchObject({
		paint: { 'background-color': '#101010' },
	});
	expect(byId(basemap.render(light), 'background')).toMatchObject({
		paint: { 'background-color': '#f8f8f8' },
	});
});
