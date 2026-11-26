import {
	validateStyleMin,
	type LayerSpecification,
} from '@maplibre/maplibre-gl-style-spec';
import { describe, expect, test } from 'vitest';
import * as pm from '../src/protomaps/plates';
import { light } from '../src/theme';

const validate = (layers: LayerSpecification[]) =>
	validateStyleMin({
		version: 8,
		glyphs: 'https://example.com/{fontstack}/{range}.pbf',
		sprite: 'https://example.com/sprite',
		sources: {
			protomaps: { type: 'vector', url: 'https://example.com/tiles.json' },
		},
		layers,
	});

const plates = Object.entries(pm);

describe('protomaps plates', () => {
	test.each(plates)(
		'%s renders valid GL on the protomaps source',
		(_, plate) => {
			const layers = plate.render(light);
			expect(validate(layers)).toEqual([]);
			expect(
				layers.every(
					(layer) => 'source-layer' in layer && layer.filter !== undefined,
				),
			).toBe(true);
		},
	);

	test('a stock filter can change where it sits', () => {
		const town = pm.labelPlaceCityMajor
			.id('town')
			.filter((f) => f.drop('capital', 'min_zoom').kindDetail('town'));
		const [layer] = town.render(light);
		expect(layer && 'filter' in layer && layer.filter).toEqual([
			'all',
			['==', ['geometry-type'], 'Point'],
			['==', ['get', 'kind'], 'locality'],
			['==', ['get', 'kind_detail'], 'town'],
		]);
	});
});
