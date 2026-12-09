import {
	validateStyleMin,
	type LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { design, group, layer, maplibre } from '#core';
import { basemap, protomaps } from '#guardian/interactives';
import { light } from '#guardian/theme';
import { fill } from '#guardian/tools';

const sources = {
	results: { type: 'geojson', data: 'https://example.com/results.json' },
} as const;

const ids = (layers: LayerSpecification[]) => layers.map(({ id }) => id);
const byId = (layers: LayerSpecification[], id: string) =>
	layers.find((l) => l.id === id);

test('a consumer changes stock pieces where they sit, and the stock stays the same', () => {
	const stock = JSON.stringify(basemap.render(light));

	const landMass = design({ fill }, ({ theme: { color } }) => ({
		type: 'fill',
		paint: { 'fill-color': color('background') },
	}))
		.id('land-mass')
		.source(protomaps.earth)
		.filter((f) => f.is('kind', 'earth'));

	const cities = ['Reading', 'Basingstoke'] as const;

	const map = basemap
		.pick('background', 'land', 'label.place.city.major')
		.theme({
			options: { textField: ['coalesce', ['get', 'name:en'], ['get', 'name']] },
		})
		.insert({ after: 'background' }, { landMass })
		.edit('label.place.city.major', (plate) =>
			plate
				.filter((f) => f.name(...cities))
				.redesign(({ tools: { label } }) => [label.size(13), { minzoom: 0 }]),
		);

	const style = maplibre.style(map, light);
	expect(validateStyleMin(style)).toEqual([]);
	const order = ids(style.layers);
	expect(order.slice(0, 2)).toEqual(['background', 'land-mass']);
	expect(order.at(-1)).toBe('label-place-city-major');
	expect(byId(style.layers, 'label-place-city-major')).toMatchObject({
		minzoom: 0,
		filter: [
			'all',
			['==', ['geometry-type'], 'Point'],
			['==', ['get', 'kind'], 'locality'],
			[
				'any',
				['in', ['get', 'name'], ['literal', cities]],
				['in', ['get', 'name:en'], ['literal', cities]],
			],
		],
		layout: {
			'text-size': 13,
			'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
		},
	});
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
		.omit('label')
		.edit('transport', (transport) =>
			transport.redesign(({ tools }) => tools.visibility?.dim(0.5)),
		);
	const labels = basemap.pick('label.place');
	const map = group({ base, results, labels });

	const style = maplibre.style(map, light, { sources });
	expect(validateStyleMin(style)).toEqual([]);

	const order = ids(style.layers);
	expect(order.indexOf('results')).toBe(base.render(light).length);
	expect(order.slice(order.indexOf('results') + 1)).toEqual(
		ids(labels.render(light)),
	);
	expect(byId(style.layers, 'transport-road-path')).toMatchObject({
		paint: { 'line-opacity': 0.5 },
	});

	expect(() => group({ a: basemap, b: basemap }).render(light)).toThrow(
		'More than one layer has the id "background".',
	);
});
test('a consumer highlights some features with a fork', () => {
	const map = basemap.fork(
		'transport.road.motorway',
		'm1',
		(plate) =>
			plate
				.filter((f) => f.is('ref', 'M1'))
				.redesign(({ tools }) => tools.emphasis('highlight')),
		{ exclusive: true },
	);

	const style = maplibre.style(map, light);
	expect(validateStyleMin(style)).toEqual([]);
	expect(ids(map.pick('transport.road').render(light)).at(-1)).toBe(
		'transport-road-motorway-m1-fill',
	);
	expect(
		JSON.stringify(byId(style.layers, 'transport-road-motorway-fill')),
	).toContain('["!",');

	expect(() =>
		basemap.fork('label.place.town', 'same', (plate) => plate, {
			exclusive: true,
		}),
	).toThrow('must change the filter');
});

test('a consumer marks, restyles and emphasises labels', () => {
	const map = basemap
		.pick('label.place.city.minor')
		.edit('label.place.city.minor', (plate) =>
			plate.redesign(({ tools }) => [
				tools.marker.square('left'),
				tools.tier.promote(),
				tools.label.weight('bold'),
				tools.label.halo('none'),
			]),
		)
		.fork(
			'label.place.city.minor',
			'subject',
			(plate) =>
				plate
					.filter((f) => f.name('St Helens'))
					.redesign(({ tools }) => tools.emphasis('subject')),
			{ exclusive: true },
		);

	const style = maplibre.style(map, light);
	expect(validateStyleMin(style)).toEqual([]);
	expect(byId(style.layers, 'label-place-city-minor-subject')).toMatchObject({
		layout: {
			'icon-image': 'guardian:square-12-subject',
			'text-anchor': 'right',
		},
		paint: { 'text-halo-width': 0 },
	});
	const towns = JSON.stringify(byId(style.layers, 'label-place-city-minor'));
	expect(towns).not.toContain(light.face('sans').font);
	expect(towns).toContain(`,${light.size('xl')}]`);
});

test('a consumer hides places, and the stock exclusions stay', () => {
	const map = basemap.edit('label.place.city.minor', (plate) =>
		plate.filter((f) => f.isNot('name', 'Wigan')),
	);

	const style = maplibre.style(map, light);
	expect(byId(style.layers, 'label-place-city-minor')).toMatchObject({
		filter: expect.arrayContaining([
			[
				'!',
				[
					'in',
					['get', 'name'],
					['literal', ['City of Westminster', 'City of London', 'Wigan']],
				],
			],
		]),
	});

	expect(() =>
		basemap.edit('label.place.city.minor', (plate) =>
			plate.filter((f) => f.omit('population')),
		),
	).toThrow(
		'Its clauses are: geometry=Point · kind=locality · kind_detail=city · capital≠yes · has(min_zoom) · min_zoom≥5 · name≠City of Westminster|City of London',
	);
});
