import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { group, layer, maplibre, source, zoom } from '#core';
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
			paint: { 'fill-color': color('background') },
		})),
	});

	expect(maplibre.style(map, light).layers[0]).toMatchObject({
		paint: { 'fill-color': '#f9f9f9' },
	});
	expect(() => maplibre.style(map)).toThrow('no colour');
});

test('a zoom value steps unless it is given a curve', () => {
	expect(zoom({ 4: 0.5, 8: 1 })).toEqual(['step', ['zoom'], 0.5, 8, 1]);
	expect(zoom({ 4: 0.5, 8: 1 }, 'linear')).toEqual([
		'interpolate',
		['linear'],
		['zoom'],
		4,
		0.5,
		8,
		1,
	]);
	expect(zoom({ 4: 0.5, 8: 1 }, 1.5)).toEqual([
		'interpolate',
		['exponential', 1.5],
		['zoom'],
		4,
		0.5,
		8,
		1,
	]);
});
