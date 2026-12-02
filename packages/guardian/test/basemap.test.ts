import { validateStyleMin } from '@maplibre/maplibre-gl-style-spec';
import { expect, test } from 'vitest';
import { group, maplibre, type Renderable } from '#core';
import * as designs from '#guardian/designs';
import { basemap } from '#guardian/interactives';
import { light } from '#guardian/theme';

interface Unbound {
	id(id: string): { source(name: string, sourceLayer: string): Renderable };
}

// Some designs are not in the basemap, so each design is tested here.
test('every design renders valid GL', () => {
	const plates = Object.fromEntries(
		Object.entries(designs).map(([name, item]) => [
			name,
			'source' in item
				? // Each design has its own type. The test binds them all in the same way.
					// oxlint-disable-next-line typescript/no-unsafe-type-assertion
					(item as unknown as Unbound).id(name).source('protomaps', 'test')
				: item,
		]),
	);

	const style = maplibre.style(group(plates), light, {
		sources: {
			protomaps: { type: 'vector', url: 'https://example.com/tiles.json' },
		},
	});

	expect(validateStyleMin(style)).toEqual([]);
});

// The roads do not join at junctions if a casing draws over the fill of another road.
test('the surface roads draw all their casings below all their fills', () => {
	const names = basemap
		.pick('roads.surface')
		.render(light)
		.map(({ id }) => id.split('-').at(-1));

	expect(names.indexOf('fill')).toBeGreaterThan(0);
	expect(names.lastIndexOf('casing')).toBeLessThan(names.indexOf('fill'));
});
