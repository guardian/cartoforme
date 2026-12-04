import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { group, layer, maplibre, source } from '#core';
import { layer as protomapsLayer } from '#guardian/interactives';
import { light } from '#guardian/theme';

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
				paint: { 'fill-color': '#f9f9f9' },
			}),
			results: layer({ id: 'results', type: 'fill', source: results }),
		}),
	);

	expect(validateStyleMin(style)).toEqual([]);
	expect(Object.keys(style.sources)).toEqual(['protomaps', 'results']);
});

test('a layer that asks for tokens needs a theme', () => {
	const map = protomapsLayer<'earth'>(({ color }) => ({
		id: 'land',
		type: 'fill',
		'source-layer': 'earth',
		paint: { 'fill-color': color('background') },
	}));

	expect(validateStyleMin(maplibre.style(map, light))).toEqual([]);
	expect(() => maplibre.style(map)).toThrow('no colour');
});
