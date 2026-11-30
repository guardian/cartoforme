import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { group, layer, maplibre, source } from 'cartoforme-core';
import { expect, test } from 'vitest';
import { layer as protomapsLayer } from '../src/protomaps';
import { light } from '../src/theme';

const results = source('results', {
	type: 'geojson',
	data: 'https://example.com/results.json',
});

test('a consumer adds layers to a source, with no theme', () => {
	const style = maplibre.style(
		group({
			earth: protomapsLayer({
				id: 'earth',
				type: 'fill',
				'source-layer': 'earth',
				filter: (f) => f.is('kind', 'earth'),
				paint: { 'fill-color': '#f8f8f8' },
			}),
			results: layer({ id: 'results', type: 'fill', source: results }),
		}),
	);

	expect(validateStyleMin(style)).toEqual([]);
	expect(Object.keys(style.sources)).toEqual(['protomaps', 'results']);
	expect(style.layers[0]).toMatchObject({
		source: 'protomaps',
		'source-layer': 'earth',
		filter: ['==', ['get', 'kind'], 'earth'],
	});
	expect(style.glyphs).toBeUndefined();
});

test('a layer asks the theme for tokens when it has one', () => {
	const map = group({
		land: protomapsLayer<'earth'>(({ color }) => ({
			id: 'land',
			type: 'fill',
			'source-layer': 'earth',
			paint: { 'fill-color': color('land.fill') },
		})),
	});

	expect(maplibre.style(map, light).layers[0]).toMatchObject({
		paint: { 'fill-color': '#f8f8f8' },
	});
	expect(() => maplibre.style(map)).toThrow('no colour');
});
